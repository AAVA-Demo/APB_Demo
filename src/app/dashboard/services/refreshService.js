(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('refreshService',['$interval',function($interval){
var self=this;var refreshInterval=null;self.startRefresh=function(callback,intervalMs){
if(refreshInterval){$interval.cancel(refreshInterval);}
refreshInterval=$interval(callback,intervalMs);};self.stopRefresh=function(){
if(refreshInterval){$interval.cancel(refreshInterval);refreshInterval=null;}};}]);
})();