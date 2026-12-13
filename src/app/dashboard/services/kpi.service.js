(function() {
'use strict';
angular.module('creditCard.dashboard').factory('KPIService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
const service = {
getKPIs: getKPIs
};
return service;
function getKPIs() {
const url = API_CONFIG.baseUrl + API_CONFIG.endpoints.kpis;
return $http.get(url).then(response => response.data).catch(error => {
const mockData = {
monthlySpend: 15420.50,
totalCreditLimit: 150000,
availableCredit: 98500,
outstandingAmount: 51500
};
return mockData;
});
}
}]);
})();