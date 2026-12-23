import journeyNodesData from '../data/journeyNodes.json';
import type { DifficultyTier, JourneyNode, JourneyNodeStatus } from '../types/game';

export const JOURNEY_NODES = journeyNodesData as JourneyNode[];

export const JOURNEY_TIERS: DifficultyTier[] = ['tourist', 'traveler', 'field_agent', 'master_detective'];

export function getNodesByTier(tier: DifficultyTier): JourneyNode[] {
  return JOURNEY_NODES.filter((node) => node.tier === tier);
}

/** First node not yet completed is the active pulsing node; earlier ones are completed, later ones locked. */
export function getJourneyStatus(nodeId: string, completedNodeIds: string[]): JourneyNodeStatus {
  if (completedNodeIds.includes(nodeId)) return 'completed';
  const firstIncomplete = JOURNEY_NODES.findIndex((node) => !completedNodeIds.includes(node.id));
  const index = JOURNEY_NODES.findIndex((node) => node.id === nodeId);
  return index === firstIncomplete ? 'active' : 'locked';
}

export function getActiveJourneyNodeId(completedNodeIds: string[]): string | null {
  return JOURNEY_NODES.find((node) => !completedNodeIds.includes(node.id))?.id ?? null;
}
