(function(){
'use strict';
angular.module('creditCardApp').service('TransactionAPIService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
this.getAllTransactions=function(){
return AuthService.getUserToken().then(function(token){
return $http.get(API_CONFIG.baseUrl+'/api/transactions',{headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
});
});
};
this.getMonthlyTransactions=function(){
return AuthService.getUserToken().then(function(token){
return $http.get(API_CONFIG.baseUrl+'/api/transactions/monthly',{headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
});
});
};
this.getCurrentMonthTransactions=function(){
return AuthService.getUserToken().then(function(token){
return $http.get(API_CONFIG.baseUrl+'/api/transactions/current-month',{headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
});
});
};
this.getTransactions=function(dateRange){
return AuthService.getUserToken().then(function(token){
var params={startDate:dateRange.startDate.toISOString(),endDate:dateRange.endDate.toISOString()};
return $http.get(API_CONFIG.baseUrl+'/api/transactions',{params:params,headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
});
});
};
this.getCardTransactions=function(cardId){
return AuthService.getUserToken().then(function(token){
return $http.get(API_CONFIG.baseUrl+'/api/transactions/card/'+cardId,{headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
});
});
};
}]);
})();