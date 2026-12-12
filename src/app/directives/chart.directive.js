(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',['$timeout',function($timeout){
return{
restrict:'E',scope:{config:'='},template:'<canvas></canvas>',link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var chart=null;
scope.$watch('config',function(newConfig){
if(newConfig){
$timeout(function(){
if(chart){chart.destroy();}
var ctx=canvas.getContext('2d');
chart=new Chart(ctx,newConfig);
},100);
}
},true);
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
}]);
})();