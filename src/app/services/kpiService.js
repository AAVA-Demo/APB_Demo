(function() {
'use strict';
angular.module('creditCardApp').factory('kpiService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api/dashboard';
const mockKPIs = {
monthlySpend: 15847.50,
totalCreditLimit: 150000,
availableCredit: 98650,
outstandingAmount: 51350,
lastUpdated: new Date()
};
return {
getKPIs: function() {
const deferred = $q.defer();
setTimeout(() => {
deferred.resolve(angular.copy(mockKPIs));
}, 300);
return deferred.promise;
}
};
}]);
})();