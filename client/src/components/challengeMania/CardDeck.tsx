import React from 'react';
import { useChallengeMania } from '@/lib/stores/useChallengeMania';
import NumberCard from '@/components/challengeMania/NumberCard';

const CardDeck: React.FC = () => {
  const { cards, selectCard } = useChallengeMania();
  
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
      {cards.map((card) => (
        <NumberCard
          key={card.id}
          id={card.id}
          value={card.value}
          isSelected={card.isSelected}
          onClick={() => selectCard(card.id)}
        />
      ))}
    </div>
  );
};

export default CardDeck;