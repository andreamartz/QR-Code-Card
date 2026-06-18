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
        <img className={styles.image} src={image} alt="QR code" />
        <article className={styles.article}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
        </article>
      </div>
    </div>
  );
};

export default QRCodeCard;
