(function() {
'use strict';
angular.module('dashboardModule')
.service('DashboardService', ['$http', '$q', function($http, $q) {
var apiBase = '/api';
this.getKPIs = function() {
return $http.get(apiBase + '/dashboard/kpis')
.then(function(response) {
return response.data;
})
.catch(function(error) {
console.error('Error fetching KPIs:', error);
return $q.reject(error);
});
};
this.getCreditCards = function() {
return $http.get(apiBase + '/cards')
.then(function(response) {
return response.data;
})
.catch(function(error) {
console.error('Error fetching credit cards:', error);
return $q.reject(error);
});
};
}]);
})();