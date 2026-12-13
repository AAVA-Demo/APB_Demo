(function(){
'use strict';
angular.module('dashboardOverviewModule').service('DashboardService',DashboardService);
DashboardService.$inject=['$http','$q'];
function DashboardService($http,$q){
var vm=this;
vm.getKpiAggregate=function(){
return $http.get('/api/kpi/aggregate').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
vm.getCardsSummary=function(){
return $http.get('/api/cards/summary').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}
})();