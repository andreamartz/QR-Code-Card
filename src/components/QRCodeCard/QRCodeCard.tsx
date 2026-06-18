import styles from './QRCodeCard.module.css';

type QRCodeCardType = {
  image: string;
  title: string;
  description: string;
}

const QRCodeCard = ({ image, title, description }: QRCodeCardType) => {
  return (
    <div className={styles.parent}>
      <div className={styles.container}>
        <img className={styles.image} src={image} alt="QR code linked to Frontend Mentor" />
        <article className={styles.article}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </article>
      </div>
    </div>
  );
};

export default QRCodeCard;
