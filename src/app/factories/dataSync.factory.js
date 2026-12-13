(function(){
'use strict';
angular.module('creditCardApp').factory('dataSyncFactory',['$http','$interval','$rootScope','$q','CreditCardModel',function($http,$interval,$rootScope,$q,CreditCardModel){
let syncInterval=null;
const factory={};
factory.startSync=function(callback){
factory.fetchData().then(callback);
if(syncInterval){
$interval.cancel(syncInterval);
}
syncInterval=$interval(function(){
factory.fetchData().then(callback);
},30000);
};
factory.stopSync=function(){
if(syncInterval){
$interval.cancel(syncInterval);
syncInterval=null;
}
};
factory.fetchData=function(){
const deferred=$q.defer();
$http.get('/api/creditcards').then(function(response){
const cards=response.data.map(function(c){return new CreditCardModel(c);});
$rootScope.$broadcast('dataSync:updated',cards);
deferred.resolve(cards);
},function(error){
const mockCards=factory.generateMockCards();
$rootScope.$broadcast('dataSync:updated',mockCards);
deferred.resolve(mockCards);
});
return deferred.promise;
};
factory.generateMockCards=function(){
return[new CreditCardModel({cardId:'CARD-001',cardNumber:'4111111111111111',cardType:'Visa',creditLimit:50000,availableCredit:30000,outstandingAmount:20000,lastUpdated:new Date()}),new CreditCardModel({cardId:'CARD-002',cardNumber:'5500000000000004',cardType:'MasterCard',creditLimit:30000,availableCredit:15000,outstandingAmount:15000,lastUpdated:new Date()}),new CreditCardModel({cardId:'CARD-003',cardNumber:'340000000000009',cardType:'Amex',creditLimit:70000,availableCredit:50000,outstandingAmount:20000,lastUpdated:new Date()})];
};
return factory;
}]);
})();