'use client';

import { CardStatus } from '../status';

export default function ErrorCard() {
  return <CardStatus retry={() => location.reload()} />;
}
