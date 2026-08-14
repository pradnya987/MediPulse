package com.hms.service;

import java.util.List;

import com.hms.dto.ReceptionistRequest;
import com.hms.dto.ReceptionistResponse;

public interface ReceptionistService {

    ReceptionistResponse createReceptionist(ReceptionistRequest request);

    List<ReceptionistResponse> getAllReceptionists();

    ReceptionistResponse getReceptionistById(Long id);

    ReceptionistResponse updateReceptionist(Long id, ReceptionistRequest request);

    void deleteReceptionist(Long id);

}