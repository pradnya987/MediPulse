package com.hms.entity;

import com.hms.enums.Shift;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "nurses")
public class Nurse extends BaseEntity {

    @Id
    @Column(name = "user_id")
    private Long userId;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @MapsId
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false)
    private String qualification;

    @Column(nullable = false)
    private String ward;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Shift shift;
}