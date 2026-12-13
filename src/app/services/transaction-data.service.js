(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
this.getTransactions=function(userId,period){
const token=AuthService.getToken();
const periodParam=period||'12months';
return $http({method:'GET',url:`${API_CONFIG.baseUrl}/users/${userId}/transactions`,params:{period:periodParam},headers:{'Authorization':`Bearer ${token}`},timeout:API_CONFIG.timeout}).then(response=>{
if(response.data&&Array.isArray(response.data)){
return response.data;
}
return[];
}).catch(error=>{
console.error('Error fetching transactions:',error);
return $q.reject(error);
});
};
}]);
})();