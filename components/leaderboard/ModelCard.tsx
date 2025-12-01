import { BestModel } from '@/lib/types';
import { ExternalLink, Trophy, Medal, Award } from 'lucide-react';

interface ModelCardProps {
  bestModel: BestModel;
  rank: number;
}

export function ModelCard({ bestModel, rank }: ModelCardProps) {
  const { model, benchmark } = bestModel;
  
  const modelName = model.fullname;
  const modelUrl = `https://huggingface.co/${modelName}`;
  const formattedScore = benchmark.score.toFixed(2);
  const typeEmoji = model.T;
  
  const getRankIcon = () => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />;
    return null;
  };
  
  return (
    <div className="group relative overflow-hidden rounded-lg border border-border bg-card p-4 transition-all hover:shadow-lg hover:border-primary/50">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
            {rank}
          </div>
          {getRankIcon()}
        </div>
        <span className="text-xl">{typeEmoji}</span>
      </div>
      
      <div className="mb-3">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-2xl font-bold text-primary">{formattedScore}</span>
          <span className="text-xs text-muted-foreground">score</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div>
          <a
            href={modelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors group/link"
          >
            <span className="line-clamp-2 leading-tight">{modelName}</span>
            <ExternalLink className="h-3 w-3 flex-shrink-0 opacity-0 group-hover/link:opacity-100 transition-opacity" />
          </a>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-muted-foreground">Arch</p>
            <p className="font-medium text-foreground line-clamp-1 leading-tight">
              {model.Architecture}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Params</p>
            <p className="font-medium text-foreground">
              {model['#Params (B)']}B
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">{model.Precision}</span>
          <span className="text-muted-foreground line-clamp-1">{model['Hub License']}</span>
        </div>
      </div>
    </div>
  );
}
