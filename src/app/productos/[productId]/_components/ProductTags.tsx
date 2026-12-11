import { Badge } from '@/components/ui/Badge/Badge';
import { ShimmerBadge } from '@/components/ui/Badge/ShimmerBadge';
import { badgeConfig, type BadgeConfig, type BadgeType } from '@/features/products';

interface ProductTagsProps {
  tags?: BadgeType[];
}

export function ProductTags({ tags }: ProductTagsProps) {
  if (!tags?.length) return null;

  return (
    <div className='flex flex-wrap gap-2'>
      {tags.map((tag) => {
        const config: BadgeConfig = badgeConfig[tag];
        const BadgeComponent = config.shimmer ? ShimmerBadge : Badge;

        return (
          <BadgeComponent key={tag} variant={config.variant} title={config.description}>
            {config.label}
          </BadgeComponent>
        );
      })}
    </div>
  );
}
