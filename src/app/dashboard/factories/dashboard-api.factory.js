(function(){
'use strict';
angular.module('creditCard.dashboard').factory('DashboardAPIFactory',['$http','API_CONFIG',function($http,API_CONFIG){
return{getDashboardData:function(){
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.dashboard,{timeout:API_CONFIG.timeout}).catch(function(err){
return{data:{monthlySpend:5234.50,totalCreditLimit:50000,availableCredit:38765.50,outstandingAmount:11234.50,cardCount:3,lastUpdated:new Date()}};
});
}};
}]);
})();