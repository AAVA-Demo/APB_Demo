(function(){
'use strict';
angular.module('creditCardApp').service('CardIssuerService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var issuerCache={};
this.getIssuerDetails=function(issuerId){
var deferred=$q.defer();
if(issuerCache[issuerId]){deferred.resolve(issuerCache[issuerId]);return deferred.promise;}
var mockIssuers={issuer1:{issuerId:'issuer1',name:'Chase Bank',logo:'chase-logo.png'},issuer2:{issuerId:'issuer2',name:'Citibank',logo:'citi-logo.png'},issuer3:{issuerId:'issuer3',name:'American Express',logo:'amex-logo.png'}};
setTimeout(function(){
var issuer=mockIssuers[issuerId]||{issuerId:issuerId,name:'Unknown Issuer',logo:'default-logo.png'};
issuerCache[issuerId]=issuer;
deferred.resolve(issuer);
},100);
return deferred.promise;
};
}]);
})();