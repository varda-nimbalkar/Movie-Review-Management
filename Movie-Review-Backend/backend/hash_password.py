from app.utils.password_utils import hash_password

if __name__ == "__main__":
    password = "Admin@123"
    hashed = hash_password(password)

    print("Password:", password)
    print("Hashed Password:")
    print(hashed)
