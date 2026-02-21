import { createActorHook } from 'ic-use-actor';
import { _SERVICE } from '@declarations/mines_backend/mines_backend.did';
import { idlFactory } from '@declarations/mines_backend/mines_backend.did.js';

const canisterId = 'cdafl-giaaa-aaaal-qstfq-cai';

const useMinesActor = createActorHook<_SERVICE>({
  canisterId,
  idlFactory,
});

export default useMinesActor;
