import React from 'react'
import { Link } from 'react-router-dom'
import logos from '../assets/logos.jpg';
import { ArrowRight, Icon, MapPin } from 'lucide-react'
import { Phone, Mail } from 'lucide-react'
import { footerStyles as styles } from '../assets/dummystyles'
import { quickLinks, socialLinks } from '../assets/dummydata'

const Footer = () => {
  return (
    <footer className={styles.footer}>
        <div className={styles.container}>
            <div className={styles.grid}>
                <div className={styles.logoBlock}>
                    <Link to='/' className={styles.logoLink}>
                    <img src={logos} alt='logo' className={styles.logoImg}/>
                    <h1 className={styles.logoText}>
                        BOOKSHELL
                    </h1>
                    </Link>
                    <p className={styles.aboutText}>
                        Your gateway to literary adventure Discover,explore, and yourself world of books.
                    </p>
                    <div className={styles.socialWrap}>
                        {socialLinks.map(({Icon, url}, i)=>(
                            <a href={url} key={i} target='_blank' className={styles.socialButton}>
                                <Icon className={styles.socialIcon}/>
                            </a>
                        ))}
                    </div>
                </div>

                <div className={styles.quickLinksBlock}>
                    <h3 className={styles.quickLinksTitle}>Quick Links</h3>
                    <ul className={styles.quickLinksList}>
                        {
                            quickLinks.map((link, idx)=>(
                                <li key={idx}>
                                    <Link to={link.url} className={styles.quickLinkItem}>
                                    <span className={styles.quickLinkDot}></span>
                                    {link.title}
                                    </Link>
                                </li>
                            ))
                        }
                    </ul>
                </div>
                <div className={styles.newsletterBlock}>
                    <h3 className={styles.newsletterTitle}>stay Updated</h3>
                    <p className={styles.newsletterText}>
                        Subscribe to uor newletter for the latest releases and exclusive offers
                    </p>
                    <form className={styles.formWrap}>
                        <input type='email' placeholder='Enter your email' className={styles.input}/>
                        <button type="submit" className={styles.button}>
                            <ArrowRight className='h-4 w-4'/>
                        </button>

                    </form>
                </div>
                <div className={styles.contactBlock}>
                    <h3 className={styles.contactTitle}>Contact us</h3>
                    <div className={styles.contactList}>
                        <div className={styles.contactItem}>
                            <MapPin className={styles.contactIcon}/>
                            <span>123 Literary Lane, Bookville, Bk 12345</span>
                        </div>
                        <div className={styles.contactRow}>
                            <Phone className={styles.contactIconInline}/>
                            <span>+91 8610817636</span>
                        </div>
                        <div className={styles.contactRow}>
                            <Mail className={styles.contactIconInline}/>
                            <span>shanmugapriya2072004@gmail.com</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>

    </footer>
  )
}

export default Footer