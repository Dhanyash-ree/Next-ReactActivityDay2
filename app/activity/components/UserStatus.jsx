export default function UserStatus({isLoggedIn}) {
    return(
        <div>
            {isLoggedIn ? <h2>Welcome Back!</h2> : <h2>Please Login</h2>}
        </div>
    )
}
