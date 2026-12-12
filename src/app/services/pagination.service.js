angular.module('creditCardApp').service('PaginationService', [function() {
  var service = this;
  service.createPaginationState = function(currentPage, pageSize, totalRecords) {
    return {
      currentPage: currentPage || 1,
      pageSize: pageSize || 10,
      totalRecords: totalRecords || 0,
      totalPages: Math.ceil((totalRecords || 0) / (pageSize || 10))
    };
  };
  service.getPageNumbers = function(paginationState) {
    var pages = [];
    for (var i = 1; i <= paginationState.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };
  service.goToPage = function(paginationState, pageNumber) {
    if (pageNumber >= 1 && pageNumber <= paginationState.totalPages) {
      paginationState.currentPage = pageNumber;
    }
    return paginationState;
  };
  service.nextPage = function(paginationState) {
    if (paginationState.currentPage < paginationState.totalPages) {
      paginationState.currentPage++;
    }
    return paginationState;
  };
  service.previousPage = function(paginationState) {
    if (paginationState.currentPage > 1) {
      paginationState.currentPage--;
    }
    return paginationState;
  };
}]);