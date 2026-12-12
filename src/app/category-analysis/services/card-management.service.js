(function(){
'use strict';
angular.module('app.categoryAnalysis').service('CardManagementService',['$q','API_CONFIG',function($q,API_CONFIG){
const self=this;
self.getCards=function(){
const deferred=$q.defer();
const mockCards=[
{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa'},
{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard'},
{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex'}
];
deferred.resolve(mockCards);
return deferred.promise;
};
}]);
})();