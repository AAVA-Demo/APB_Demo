(function(){
'use strict';
angular.module('creditCardApp').service('CacheService',['$cacheFactory',function($cacheFactory){
const cache=$cacheFactory('appCache');
this.put=function(key,value){
cache.put(key,value);
};
this.get=function(key){
return cache.get(key);
};
this.remove=function(key){
cache.remove(key);
};
this.removeAll=function(){
cache.removeAll();
};
}]);
})();