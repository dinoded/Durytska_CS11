import book1 from '../../assets/book-1.png'
import book2 from '../../assets/book-2.png'
import book3 from '../../assets/book-3.png'
import book4 from '../../assets/book-4.png'
import book5 from '../../assets/book-5.png'
import book6 from '../../assets/book-6.png'
import { Book } from '../book/book.component'
import classes from './style.module.css'

const data_set = [
    { title: 'Quiet Bloom', oldPrice: '50.00', price: '24.00', imgSrc: book1 },
    { title: 'Sea of Light', oldPrice: '20.00', price: '17.00', imgSrc: book2 },
    { title: 'Golden Silence', oldPrice: '23.00', price: '12.00', imgSrc: book3 },
    { title: 'House of Ferns', oldPrice: '25.00', price: '19.00', imgSrc: book4 },
    { title: 'Soft Horizon', oldPrice: '25.00', price: '20.00', imgSrc: book5 },
    { title: 'Morning Glass', oldPrice: '10.00', price: '7.00', imgSrc: book6 },
]

export const Books = () => {
    return (
        <section className={classes.section}>
            <p className={classes.sub}>Book Collection</p>
            <h2 className={classes.title}>My Books</h2>
            <div className={classes.list}>
                {
                    data_set.map(el =>
                        <Book
                            title={el.title}
                            oldPrice={el.oldPrice}
                            price={el.price}
                            imgSrc={el.imgSrc}
                        />
                    )
                }
            </div>
        </section>
    )
}
