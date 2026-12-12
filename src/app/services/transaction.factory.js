(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.getCardSpend=function(cardId){
var deferred=$q.defer();
var mockSpend={cardId:cardId,monthlySpend:15200.50,categoryBreakdown:[{category:'Food & Dining',amount:4500.00},{category:'Fuel',amount:3200.00},{category:'Shopping',amount:5000.50},{category:'Travel',amount:2500.00}]};
deferred.resolve(mockSpend);
return deferred.promise;
};
return factory;
}]);
})();