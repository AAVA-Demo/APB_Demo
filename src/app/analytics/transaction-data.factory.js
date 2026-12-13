(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionDataFactory',['$http','$q','AuthService','TransactionApiFactory',function($http,$q,AuthService,TransactionApiFactory){
const factory={};
factory.getTransactions=function(dateRange){
return TransactionApiFactory.getTransactions(dateRange);
};
return factory;
}]);
})();