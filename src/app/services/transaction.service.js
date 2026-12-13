(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var apiBase='/api/transactions';
this.getTransactions=function(filters){
var config={params:filters||{}};
return $http.get(apiBase,config).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();