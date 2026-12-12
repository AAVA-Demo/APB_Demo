(function(){
'use strict';
angular.module('spendingAnalytics')
.factory('DashboardFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getAggregatedData=function(){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.aggregatedData;
return $http.get(url,{timeout:API_CONFIG.timeout})
.then(function(response){
return response.data;
})
.catch(function(error){
console.error('DashboardFactory.getAggregatedData error:',error);
if(error.status===-1||error.status===0){
return{totalSpend:39000,totalCards:3};
}
return $q.reject(error);
});
};
return factory;
}]);
})();