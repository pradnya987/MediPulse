package com.hms.service;


import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.ReceptionistRequest;
import com.hms.dto.ReceptionistResponse;
import com.hms.dto.UserResponse;
import com.hms.entity.Receptionist;
import com.hms.entity.User;
import com.hms.enums.Role;
import com.hms.exception.ResourceAlreadyExistsException;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.ReceptionistRepository;
import com.hms.repository.UserRepository;

import lombok.RequiredArgsConstructor;



@Service
@RequiredArgsConstructor
@Transactional
public class ReceptionistServiceImpl implements ReceptionistService {



    private final ReceptionistRepository receptionistRepository;

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;


    @Override
    public ReceptionistResponse createReceptionist(
            ReceptionistRequest request) {


        if (request.getUser().getPassword() == null
                || request.getUser().getPassword().isBlank()) {

            throw new IllegalArgumentException(
                    "Password is required"
            );
        }



        if (userRepository.existsByEmail(
                request.getUser().getEmail())) {

            throw new ResourceAlreadyExistsException(
                    "Email already exists."
            );
        }



        if (userRepository.existsByMobile(
                request.getUser().getMobile())) {

            throw new ResourceAlreadyExistsException(
                    "Mobile number already exists."
            );
        }



        if (request.getUser().getRole() != Role.RECEPTIONIST) {

            throw new IllegalArgumentException(
                    "Role must be RECEPTIONIST."
            );
        }



        User user = new User();


        user.setFullName(
                request.getUser().getFullName()
        );


        user.setEmail(
                request.getUser().getEmail()
        );


        user.setPassword(
                passwordEncoder.encode(
                        request.getUser().getPassword()
                )
        );


        user.setMobile(
                request.getUser().getMobile()
        );


        user.setAddress(
                request.getUser().getAddress()
        );


        user.setRole(Role.RECEPTIONIST);


        user.setActive(true);



        User savedUser =
                userRepository.save(user);




        Receptionist receptionist =
                new Receptionist();



        receptionist.setUser(savedUser);


        receptionist.setShift(
                request.getShift()
        );


        receptionist.setCounterNumber(
                request.getCounterNumber()
        );



        Receptionist savedReceptionist =
                receptionistRepository.save(receptionist);



        return mapToResponse(savedReceptionist);

    }




    @Override
    public List<ReceptionistResponse> getAllReceptionists() {


        return receptionistRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

    }




    @Override
    public ReceptionistResponse getReceptionistById(Long id) {


        Receptionist receptionist =
                receptionistRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Receptionist not found."));


        return mapToResponse(receptionist);

    }





    @Override
    public ReceptionistResponse updateReceptionist(
            Long id,
            ReceptionistRequest request) {


        Receptionist receptionist =
                receptionistRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Receptionist not found."));



        User user = receptionist.getUser();



        if (!user.getEmail()
                .equals(request.getUser().getEmail())
                &&
            userRepository.existsByEmail(
                request.getUser().getEmail())) {


            throw new ResourceAlreadyExistsException(
                    "Email already exists.");

        }




        if (!user.getMobile()
                .equals(request.getUser().getMobile())
                &&
            userRepository.existsByMobile(
                request.getUser().getMobile())) {


            throw new ResourceAlreadyExistsException(
                    "Mobile number already exists.");

        }





        user.setFullName(
                request.getUser().getFullName());



        user.setEmail(
                request.getUser().getEmail());




        if (request.getUser().getPassword() != null
                &&
            !request.getUser().getPassword().isBlank()) {


            user.setPassword(
                    passwordEncoder.encode(
                            request.getUser().getPassword()));

        }




        user.setMobile(
                request.getUser().getMobile());



        user.setAddress(
                request.getUser().getAddress());





        receptionist.setShift(
                request.getShift());



        receptionist.setCounterNumber(
                request.getCounterNumber());




        userRepository.save(user);



        Receptionist updatedReceptionist =
                receptionistRepository.save(receptionist);



        return mapToResponse(updatedReceptionist);

    }






    @Override
    public void deleteReceptionist(Long id) {


        Receptionist receptionist =
                receptionistRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Receptionist not found."));



        receptionistRepository.delete(receptionist);



        userRepository.delete(
                receptionist.getUser());

    }







    private ReceptionistResponse mapToResponse(
            Receptionist receptionist) {


        User user = receptionist.getUser();



        UserResponse userResponse = new UserResponse();


        userResponse.setUserId(
                user.getUserId());


        userResponse.setFullName(
                user.getFullName());


        userResponse.setEmail(
                user.getEmail());


        userResponse.setMobile(
                user.getMobile());


        userResponse.setAddress(
                user.getAddress());


        userResponse.setRole(
                user.getRole());


        userResponse.setActive(
                user.getActive());




        ReceptionistResponse response =
                new ReceptionistResponse();



        response.setUserId(
                receptionist.getUserId());



        response.setUser(
                userResponse);



        response.setShift(
                receptionist.getShift());



        response.setCounterNumber(
                receptionist.getCounterNumber());



        return response;

    }

}