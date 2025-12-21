'use client';

import { useEffect, useState } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { Metaplex } from '@metaplex-foundation/js';
import { motion } from 'framer-motion';
import { Image as ImageIcon, ExternalLink, Loader2 } from 'lucide-react';
import Image from 'next/image';

type NFTMetadata = {
  name: string;
  symbol: string;
  uri: string;
  image?: string;
  description?: string;
  mint: string;
};

export function NFTGallery() {
  const { connection } = useConnection();
  const { publicKey, connected } = useWallet();
  const [nfts, setNfts] = useState<NFTMetadata[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNFTs = async () => {
      if (!publicKey || !connected) {
        setNfts([]);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Initialize Metaplex
        const metaplex = Metaplex.make(connection);

        // Fetch all NFTs owned by the connected wallet
        const nftsData = await metaplex
          .nfts()
          .findAllByOwner({ owner: publicKey });

        // Fetch metadata for each NFT
        const nftsWithMetadata = await Promise.all(
          nftsData.slice(0, 6).map(async (nft) => {
            try {
              // Fetch off-chain metadata
              const metadata = await fetch(nft.uri).then((res) => res.json());

              return {
                name: nft.name,
                symbol: nft.symbol,
                uri: nft.uri,
                image: metadata.image,
                description: metadata.description,
                mint: nft.address.toBase58(),
              };
            } catch (err) {
              // If metadata fetch fails, return basic info
              return {
                name: nft.name,
                symbol: nft.symbol,
                uri: nft.uri,
                mint: nft.address.toBase58(),
              };
            }
          })
        );

        setNfts(nftsWithMetadata);
      } catch (err) {
        console.error('Error fetching NFTs:', err);
        setError('Failed to fetch NFTs. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchNFTs();
  }, [publicKey, connected, connection]);

  if (!connected) {
    return (
      <div className="text-center py-12 px-6 bg-primary-900/50 border border-primary-800 rounded-lg">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-500/10 flex items-center justify-center">
          <ImageIcon className="w-8 h-8 text-purple-400" />
        </div>
        <h3 className="text-lg font-semibold text-primary-200 mb-2">Connect Your Wallet</h3>
        <p className="text-sm text-primary-400">
          Connect your Solana wallet to view your NFT collection
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-12 px-6 bg-primary-900/50 border border-primary-800 rounded-lg">
        <Loader2 className="w-8 h-8 mx-auto mb-4 text-blue-500 animate-spin" />
        <p className="text-sm text-primary-400">Loading your NFTs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 px-6 bg-primary-900/50 border border-primary-800 rounded-lg">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center">
          <ImageIcon className="w-8 h-8 text-red-400" />
        </div>
        <h3 className="text-lg font-semibold text-primary-200 mb-2">Error Loading NFTs</h3>
        <p className="text-sm text-primary-400">{error}</p>
      </div>
    );
  }

  if (nfts.length === 0) {
    return (
      <div className="text-center py-12 px-6 bg-primary-900/50 border border-primary-800 rounded-lg">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-800 flex items-center justify-center">
          <ImageIcon className="w-8 h-8 text-primary-500" />
        </div>
        <h3 className="text-lg font-semibold text-primary-200 mb-2">No NFTs Found</h3>
        <p className="text-sm text-primary-400">
          This wallet doesn't contain any NFTs on Solana devnet
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {nfts.map((nft, index) => (
        <motion.div
          key={nft.mint}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-primary-900/50 border border-primary-800 rounded-lg overflow-hidden hover:border-primary-700 transition-colors group"
        >
          {/* NFT Image */}
          <div className="aspect-square bg-primary-800 relative overflow-hidden">
            {nft.image ? (
              <Image
                src={nft.image}
                alt={nft.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                unoptimized // For external URLs
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ImageIcon className="w-12 h-12 text-primary-600" />
              </div>
            )}
          </div>

          {/* NFT Details */}
          <div className="p-4">
            <h4 className="font-semibold text-primary-200 mb-1 truncate">{nft.name}</h4>
            {nft.symbol && (
              <p className="text-xs text-primary-500 mb-2">{nft.symbol}</p>
            )}
            {nft.description && (
              <p className="text-sm text-primary-400 mb-3 line-clamp-2">
                {nft.description}
              </p>
            )}
            
            {/* View on Explorer */}
            <a
              href={`https://explorer.solana.com/address/${nft.mint}?cluster=devnet`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              View on Explorer
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
