import journeyNodesData from '../data/journeyNodes.json';
import type { DifficultyTier, JourneyNode, JourneyNodeStatus } from '../types/game';

export const JOURNEY_NODES = (journeyNodesData as unknown as JourneyNode[]);
export const JOURNEY_UNITS = [1, 2, 3, 4, 5, 6];
export const JOURNEY_TIERS: DifficultyTier[] = ['tourist', 'traveler', 'field_agent', 'master_detective'];

export function getNodesByTier(tier: DifficultyTier): JourneyNode[] {
  return JOURNEY_NODES.filter((node) => node.tier === tier);
}

export function getNodesByUnit(unit: number): JourneyNode[] {
  return JOURNEY_NODES.filter((node) => node.unit === unit);
}

export function getJourneyStatus(nodeId: string, completedNodeIds: string[], claimedChests: string[] = []): JourneyNodeStatus {
  const idx = JOURNEY_NODES.findIndex((n) => n.id === nodeId);
  if (idx === -1) return 'locked';
  const node = JOURNEY_NODES[idx];

  const isFinished = node.kind === 'case'
    ? completedNodeIds.includes(nodeId)
    : claimedChests.includes(nodeId);

  if (isFinished) return 'completed';

  const prevIsFinished = idx === 0 || (
    JOURNEY_NODES[idx - 1].kind === 'case'
      ? completedNodeIds.includes(JOURNEY_NODES[idx - 1].id)
      : claimedChests.includes(JOURNEY_NODES[idx - 1].id)
  );

  if (!prevIsFinished) return 'locked';

  if (node.kind === 'chest') return 'active';

  const firstUnfinishedIdx = JOURNEY_NODES.findIndex((n) => {
    const id = n.id;
    return !(n.kind === 'case' ? completedNodeIds.includes(id) : claimedChests.includes(id));
  });

  return idx === firstUnfinishedIdx ? 'active' : 'locked';
}

export function getNextPlayableNode(completedNodeIds: string[], claimedChests: string[]): JourneyNode | undefined {
  return JOURNEY_NODES.find((node) => getJourneyStatus(node.id, completedNodeIds, claimedChests) === 'active');
}

export function getActiveJourneyNodeId(completedNodeIds: string[], claimedChests: string[] = []): string | null {
  return getNextPlayableNode(completedNodeIds, claimedChests)?.id ?? null;
}
