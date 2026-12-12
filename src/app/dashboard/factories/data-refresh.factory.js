(function(){
'use strict';
angular.module('creditCard.dashboard').factory('DataRefreshFactory',DataRefreshFactory);
DataRefreshFactory.$inject=['$interval','$rootScope'];
function DataRefreshFactory($interval,$rootScope){
var intervalPromise=null;
var factory={
startAutoRefresh:function(callback,intervalMs){
if(intervalPromise){
$interval.cancel(intervalPromise);
}
intervalPromise=$interval(function(){
callback();
},intervalMs||300000);
},
stopAutoRefresh:function(){
if(intervalPromise){
$interval.cancel(intervalPromise);
intervalPromise=null;
}
}
};
return factory;
}
})();