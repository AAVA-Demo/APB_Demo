(function(){
'use strict';
angular.module('creditCardApp')
.service('ApiGatewayService',['$http','$q',function($http,$q){
const self=this;
self.getCreditCardData=function(){
return $http.get('/api/cards/summary').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching credit card data:',error);
return $q.reject(error);
});
};
self.getTransactions=function(params){
return $http.get('/api/transactions',{params:params}).then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching transactions:',error);
return $q.reject(error);
});
};
}]);
})();