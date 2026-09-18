export interface UserLookupPort { findById(id: number): Promise<{ id: number } | null>; }
