(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{
data:'<',
chartType:'@'
},
template:'<canvas id="spendingChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.totalAmount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:scope.chartType||'pie',
data:{
labels:labels,
datasets:[{
data:values,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:false
}
});
}
});
}
};
}]);
})();