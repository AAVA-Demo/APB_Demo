(function(){
'use strict';
angular.module('creditCardApp').service('CardCacheService',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('cardCache');
this.checkCache=function(cardIds){
var key='cards_'+cardIds.join('_');
return cache.get(key);
};
this.cacheCards=function(cardIds,cards){
var key='cards_'+cardIds.join('_');
cache.put(key,cards);
};
this.clear=function(){
cache.removeAll();
};
}]);
})();