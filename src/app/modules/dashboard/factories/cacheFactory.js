(function(){
'use strict';
angular.module('creditCardDashboardModule').factory('CacheFactory',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('dashboardCache',{capacity:10});
return{get:function(key){return cache.get(key);},put:function(key,value){cache.put(key,value);},remove:function(key){cache.remove(key);}};
}]);
})();