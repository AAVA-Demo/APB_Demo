(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['$http','$q'];
function AnalyticsService($http,$q){
var vm=this;
vm.getCategorySummary=function(){
return $http.get('/api/analytics/category-summary').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
vm.getTransactionsByCategory=function(category){
return $http.get('/api/transactions?category='+encodeURIComponent(category)).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
vm.getTransactions=function(){
return $http.get('/api/transactions').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}
})();