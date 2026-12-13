(function(){
'use strict';
angular.module('cardTrackingModule').factory('TransactionServiceFactory',['$http','$q','AuthService','TransactionApiFactory',function($http,$q,AuthService,TransactionApiFactory){
const factory={};
factory.getTransactionsByCard=function(cardId){
return TransactionApiFactory.getTransactionsByCard(cardId);
};
return factory;
}]);
})();