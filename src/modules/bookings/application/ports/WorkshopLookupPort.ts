export interface WorkshopRef { id: number; capacity: number; }
export interface WorkshopLookupPort { findById(id: number): Promise<WorkshopRef | null>; }
