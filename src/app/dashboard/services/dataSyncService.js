(function(){
'use strict';
angular.module('dashboard').service('dataSyncService',['$interval',function($interval){
const self=this;
self.startPolling=function(callback,intervalMs){
return $interval(callback,intervalMs);
};
}]);
})();