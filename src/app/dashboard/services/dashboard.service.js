(function() {
'use strict';
angular.module('app.dashboard').service('DashboardService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api';
this.getKPIs = function() {
return $http.get(`${API_BASE}/dashboard/kpis`).then(response => response.data).catch(err => {
console.error('Error fetching KPIs:', err);
return $q.reject(err);
});
};
}]);
})();