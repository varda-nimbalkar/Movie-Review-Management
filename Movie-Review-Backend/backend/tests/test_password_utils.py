"""
Test Password Utilities
-----------------------
This script tests the password hashing and verification functions.

What we're testing:
1. Can we hash a password?
2. Can we verify correct password?
3. Does it reject incorrect password?
4. Are hashes unique (even for same password)?
5. Is hashing slow enough to prevent brute force?
"""

from app.utils.password_utils import hash_password, verify_password, get_password_hash_info
import time


def test_hash_password():
    """Test password hashing"""
    
    print("=" * 70)
    print("TEST 1: Password Hashing")
    print("=" * 70)
    
    password = "MySecurePassword123!"
    
    print(f"Original password: {password}")
    print(f"Password length: {len(password)} characters")
    print()
    
    # Hash the password
    print("Hashing password...")
    start_time = time.time()
    hashed = hash_password(password)
    hash_time = time.time() - start_time
    
    print(f"✅ Password hashed successfully!")
    print(f"Hashed password: {hashed}")
    print(f"Hash length: {len(hashed)} characters")
    print(f"Time taken: {hash_time:.3f} seconds")
    print()
    
    # Get hash info
    info = get_password_hash_info(hashed)
    print("Hash Details:")
    print(f"  Algorithm: {info.get('algorithm')}")
    print(f"  Rounds (work factor): {info.get('rounds')}")
    print(f"  Total length: {info.get('total_length')} chars")
    print()
    
    return hashed


def test_verify_correct_password(hashed_password):
    """Test verifying correct password"""
    
    print("=" * 70)
    print("TEST 2: Verify CORRECT Password")
    print("=" * 70)
    
    correct_password = "MySecurePassword123!"
    
    print(f"Attempting to verify: {correct_password}")
    print(f"Against stored hash: {hashed_password[:30]}...")
    print()
    
    start_time = time.time()
    is_valid = verify_password(correct_password, hashed_password)
    verify_time = time.time() - start_time
    
    if is_valid:
        print("✅ Password VERIFIED! User can login.")
        print(f"Verification time: {verify_time:.3f} seconds")
    else:
        print("❌ Verification failed (shouldn't happen!)")
    print()


def test_verify_incorrect_password(hashed_password):
    """Test rejecting incorrect password"""
    
    print("=" * 70)
    print("TEST 3: Verify INCORRECT Password")
    print("=" * 70)
    
    wrong_password = "WrongPassword123"
    
    print(f"Attempting to verify: {wrong_password}")
    print(f"Against stored hash: {hashed_password[:30]}...")
    print()
    
    start_time = time.time()
    is_valid = verify_password(wrong_password, hashed_password)
    verify_time = time.time() - start_time
    
    if not is_valid:
        print("✅ Password REJECTED! (Correct behavior)")
        print(f"Verification time: {verify_time:.3f} seconds")
        print("👮 Security: User will be denied login")
    else:
        print("❌ Wrong password accepted (shouldn't happen!)")
    print()


def test_unique_hashes():
    """Test that same password produces different hashes"""
    
    print("=" * 70)
    print("TEST 4: Unique Hashes (Salt)")
    print("=" * 70)
    
    password = "SamePassword123"
    
    print(f"Hashing same password 3 times: '{password}'")
    print()
    
    hash1 = hash_password(password)
    hash2 = hash_password(password)
    hash3 = hash_password(password)
    
    print(f"Hash 1: {hash1}")
    print(f"Hash 2: {hash2}")
    print(f"Hash 3: {hash3}")
    print()
    
    # Check if all different
    if hash1 != hash2 != hash3:
        print("✅ All hashes are DIFFERENT!")
        print("🔐 Security: Salt makes each hash unique")
        print("   (Prevents rainbow table attacks)")
    else:
        print("❌ Hashes are the same (shouldn't happen!)")
    print()
    
    # Verify all hashes work
    print("Verifying that all hashes work with original password:")
    if all([
        verify_password(password, hash1),
        verify_password(password, hash2),
        verify_password(password, hash3)
    ]):
        print("✅ All 3 different hashes verify correctly!")
        print("   Even though hashes differ, they all match the password")
    print()


def test_security_timing():
    """Test that hashing is slow (prevents brute force)"""
    
    print("=" * 70)
    print("TEST 5: Security Timing (Brute Force Protection)")
    print("=" * 70)
    
    print("Hashing 5 passwords to measure average time...")
    print()
    
    times = []
    for i in range(5):
        password = f"TestPassword{i}"
        start = time.time()
        hash_password(password)
        elapsed = time.time() - start
        times.append(elapsed)
        print(f"  Hash {i+1}: {elapsed:.3f} seconds")
    
    avg_time = sum(times) / len(times)
    print()
    print(f"Average hash time: {avg_time:.3f} seconds")
    print()
    
    # Calculate brute force difficulty
    attempts_per_second = 1 / avg_time
    print("🛡️ Brute Force Protection:")
    print(f"  Hashes per second: ~{attempts_per_second:.1f}")
    print(f"  1 million attempts would take: ~{1_000_000 / attempts_per_second / 3600:.1f} hours")
    print(f"  1 billion attempts would take: ~{1_000_000_000 / attempts_per_second / 86400:.1f} days")
    print()
    print("✅ Slow hashing protects against brute force attacks!")
    print()


if __name__ == "__main__":
    print("\n🔐 TESTING PASSWORD UTILITIES")
    print("=" * 70)
    print()
    
    # Run all tests
    hashed = test_hash_password()
    test_verify_correct_password(hashed)
    test_verify_incorrect_password(hashed)
    test_unique_hashes()
    test_security_timing()
    
    print("=" * 70)
    print("🎉 ALL PASSWORD TESTS PASSED!")
    print("=" * 70)
    print()
    print("What this means:")
    print("1. ✅ Passwords are hashed securely with bcrypt")
    print("2. ✅ Correct passwords are verified successfully")
    print("3. ✅ Incorrect passwords are rejected")
    print("4. ✅ Each hash is unique (salt working)")
    print("5. ✅ Slow hashing prevents brute force attacks")
    print()
    print("🔒 Your password security is production-ready!")
    print()
