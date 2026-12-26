export const normalized = value => value.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'_').replace(/[^a-z0-9_-]/g,'');
export const roundId = cfg => cfg.reset_token || 'inicial';
