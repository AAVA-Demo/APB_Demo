(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',CreditCardDataFactory);
CreditCardDataFactory.$inject=['$resource','$q','$cacheFactory'];
function CreditCardDataFactory($resource,$q,$cacheFactory){
var cache=$cacheFactory('creditCardCache');
var CreditCardResource=$resource('/api/creditcards/:id',{id:'@id'},{query:{method:'GET',isArray:true,cache:cache}});
return{getCreditCardData:function(){
var deferred=$q.defer();
CreditCardResource.query(function(data){
deferred.resolve(data);},function(error){
deferred.reject(error);});
return deferred.promise;},getCreditCardById:function(cardId){
var deferred=$q.defer();
CreditCardResource.get({id:cardId},function(data){
deferred.resolve(data);},function(error){
deferred.reject(error);});
return deferred.promise;},clearCache:function(){
cache.removeAll();}};
}
})();