(function(){
'use strict';
angular.module('app.analytics').directive('categoryChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="categoryChart"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.category;});
var amounts=newData.map(function(item){return item.amount;});
var colors=['#3498db','#e74c3c','#f39c12','#2ecc71','#9b59b6','#1abc9c','#34495e','#e67e22','#95a5a6'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:amounts,
backgroundColor:colors.slice(0,labels.length)
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
legend:{position:'bottom'},
title:{display:true,text:'Category-Wise Spending'}
}
});
}
},true);
}
};
});
})();