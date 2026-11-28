import { Logo } from '../logo/logo.component'
import { FooterCol } from '../footerCol/footerCol.component'
import classes from './style.module.css'

const data_set = [
    { title: 'Address', lines: ['Leaf & Letter Books', '148 Willow Street', 'Portland, OR 97205'] },
    { title: 'Opening Hours', lines: ['Monday-Friday: 9:00 AM-7:00 PM', 'Saturday: 10:00 AM-6:00 PM', 'Sunday: 11:00 AM-5:00 PM'] },
    { title: 'Contact', lines: ['Phone: +1 503 555 0148', 'Email: hello@leafandletterbooks.com'] },
    { title: 'Send Us a Message', lines: ['Looking for a particular title, planning a book-club order, or interested in an upcoming event?'] },
]

export const Footer = () => {
    return (
        <div className={classes.footer}>
            <Logo isBig={true} />
            <div className={classes.cols}>
                {
                    data_set.map(el =>
                        <FooterCol title={el.title} lines={el.lines} />
                    )
                }
            </div>
        </div>
    )
}
