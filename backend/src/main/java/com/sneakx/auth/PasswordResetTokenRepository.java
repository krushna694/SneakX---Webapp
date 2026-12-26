
package com.sneakx.auth;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.persistence.LockModeType;

public interface PasswordResetTokenRepository
                extends JpaRepository<PasswordResetToken, Long> {

        Optional<PasswordResetToken> findTopByUserIdAndUsedFalseOrderByCreatedAtDesc(
                        Long userId);

        @Lock(LockModeType.PESSIMISTIC_WRITE)
        @Query("""
                        SELECT token
                        FROM PasswordResetToken token
                        WHERE token.id = :tokenId
                        """)
        Optional<PasswordResetToken> findByIdForUpdate(
                        @Param("tokenId") Long tokenId);

        Optional<PasswordResetToken> findTopByResetTokenHashAndUsedFalse(
                        String resetTokenHash);

        @Modifying
        @Query("""
                        DELETE FROM PasswordResetToken token
                        WHERE token.user.id = :userId
                        """)
        int deleteByUserId(@Param("userId") Long userId);

        @Modifying
        @Query("""
                        UPDATE PasswordResetToken token
                        SET token.used = true
                        WHERE token.user.id = :userId
                        AND token.used = false
                        """)
        int invalidateActiveTokens(@Param("userId") Long userId);
}
