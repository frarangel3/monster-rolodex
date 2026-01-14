import Card from '../card/card.component';
import '../card-list/card-list-container.styles.css'

const CardList = ({monsters}) => {
	return (
		<div className = 'card-list-container'>
			{monsters.map(({ name, email, id }, idx) => (
				<Card
					key={`${idx}-${name}`}
					name={name}
					email={email}
					id={id}></Card>
			))}
		</div>
	);
};


export default CardList;