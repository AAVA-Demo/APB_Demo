(function(){
'use strict';
angular.module('analytics.module').directive('chartCanvas',['$timeout',function($timeout){return{restrict:'E',scope:{config:'='},template:'<canvas></canvas>',link:function(scope,element){let chart=null;scope.$watch('config',function(newConfig){if(newConfig){$timeout(function(){const canvas=element.find('canvas')[0];const ctx=canvas.getContext('2d');if(chart){chart.destroy();}chart=new Chart(ctx,newConfig);},100);}});scope.$on('$destroy',function(){if(chart){chart.destroy();}});}};}]);
})();