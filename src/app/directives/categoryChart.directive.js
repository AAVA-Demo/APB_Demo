(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'='},
template:'<canvas id="categoryChart" width="400" height="200"></canvas>',
link:function(scope,element){
var chart=null;
scope.$watch('chartData',function(newData){
if(!newData||newData.length===0)return;
$timeout(function(){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.map(function(item){return item.category;});
var data=newData.map(function(item){return item.totalAmount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:data,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
legend:{position:'bottom'}
}
});
},100);
});
}
};
}]);
})();