(function(){
'use strict';
angular.module('creditCardDashboardModule').service('DashboardApiService',DashboardApiService);
DashboardApiService.$inject=['$http','$q','$cacheFactory'];
function DashboardApiService($http,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('dashboardCache');
vm.getKPIs=function(){
var cached=cache.get('kpis');
if(cached){return $q.resolve(cached);}
return $http.get('/api/dashboard/kpis').then(function(response){
cache.put('kpis',response.data);
return response.data;
},function(error){
return $q.reject(error);
});
};
vm.getCards=function(){
return $http.get('/api/cards').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}
})();