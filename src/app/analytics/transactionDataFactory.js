(function(){
'use strict';
angular.module('creditCardApp')
.factory('transactionDataFactory',['$http','$q','$rootScope',function($http,$q,$rootScope){
var factory={};
factory.fetchTransactions=function(){
return $http.get($rootScope.apiBaseUrl+'/transactions').then(function(response){
return response.data||[];
},function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();