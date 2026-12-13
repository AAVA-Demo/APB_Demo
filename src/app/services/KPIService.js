(function() {
'use strict';
angular.module('creditCardApp').factory('KPIService', ['$http', '$q', function($http, $q) {
var API_BASE = '/api/dashboard';
var service = {
getKPIData: getKPIData
};
return service;
function getKPIData(userId) {
var deferred = $q.defer();
$http.get(API_BASE + '/kpi', {params: {userId: userId}})
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockData = {
userId: userId,
monthlySpend: 4250.75,
totalCreditLimit: 50000,
availableCredit: 35749.25,
outstandingAmount: 14250.75,
lastUpdated: new Date().toISOString()
};
deferred.resolve(mockData);
});
return deferred.promise;
}
}]);
})();