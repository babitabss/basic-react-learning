function Greeting(props) {
    return <div className="greeting-card">Hello, {props.name}!</div> 

}


function ProductCard({ image, title, price }) {
    return (
        <div className="product-card">
            <img src={image} alt={title} width="150" />
            <h3>{title}</h3>
            <p>Price: ${price}</p>
            
        </div>
    );
}

function ProfileCard({ name, email, avatar }){
    return (
        <div classname="profile-card">
            <img src={avatar} alt={name} className="avatar"/>
            <h2>{name}</h2>
            <p>{email}</p>
        </div>
    )
}

export { Greeting, ProductCard, ProfileCard};