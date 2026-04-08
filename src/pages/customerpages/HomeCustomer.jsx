import React from 'react';
import nhanDayImg from '../../assets/anh/nhanday.png';
import anhChinhImg from '../../assets/anh/anhcantach3-fotor-bg-remover-20250517203116.png';

const HomeCustomer = () => {
    return (
        <>
            <section className="banner">
                <div className="lop1"></div>
                <div className="lop2"></div>
                <div className="lop3"></div>
                
                <div className="lopt">
                    <img src={nhanDayImg} alt="Nhẫn dây" />
                </div>
                
                <div className="lop4"></div>
                
                <div className="anh1">
                    <img src={anhChinhImg} alt="Ảnh chính" />
                </div>
                
                <div className="chu1">
                    <b><i>Dấu ấn từ trang sức, toả sáng từ chính bạn</i></b>
                </div>
                
                <div className="chu2">
                    <div className="chu21"><i>Luxury</i></div>
                    <div className="chu22">
                    Bạn xứng đáng với những gì tinh tế và độc bản nhất. Hãy đến với Luxury 
                    để khám phá những thiết kế không chỉ làm đẹp, mà còn làm nên dấu ấn riêng biệt cho bạn.
                    </div>
                </div>
            </section>

   


            <style>{`
                .banner {
                    border: 0.1px solid rgba(252, 247, 242, 0.717);
                    height: 600px;
                    margin-top: 2px;
                    background-color: rgba(252, 247, 242, 0.717);
                    position: relative;
                    animation: hienra2 1s ease-in-out;
                }
                @keyframes hienra2 {
                    0% { opacity: 0; top: 0%; }
                    100% { opacity: 1; top: 0%; }
                }
                .lop1 {
                    width: 100%;
                    height: 270px;
                    background-color: rgba(183, 130, 130, 0.824);
                    margin-top: 330px;
                }
                .lopt {
                    position: absolute;
                    bottom: 230px;
                    left: 22%;
                }
                .lopt img {
                    height: 250px;
                }
                .lop2 {
                    width: 70%;
                    background-color: rgb(252, 247, 242);
                    height: 150px;
                    position: absolute;
                    bottom: 0;
                    margin-bottom: 120px;
                    left: 15%;
                }
                .lop3 {
                    width: 68%;
                    left: 16%;
                    height: 400px;
                    position: absolute;
                    background-color: rgba(185, 134, 134, 0.514);
                    bottom: 120px;
                    margin-bottom: 1%;
                }
                .banner .chu1 {
                    position: absolute;
                    width: 17%;
                    right: 18%;
                    bottom: 350px;
                    margin-bottom: 1%;
                    font-size: 25px;
                    line-height: 1.5;
                    letter-spacing: 1px;
                    color: #6f6363;
                    animation: troi 3s ease;
                }
                @keyframes troi {
                    0% { opacity: 0.5; right: 23% }
                    100% { opacity: 1; right: 18%; }
                }
                .chu2 {
                    position: absolute;
                    width: 36%;
                    height: 190px;
                    bottom: 40px;
                    left: 32%;
                    line-height: 1.5;
                    background-color: rgb(252, 247, 242);
                    display: flex;
                    align-items: center;
                    flex-direction: column;
                }
                .chu2 div {
                    width: 90%;
                    text-align: center;
                }
                .banner .chu2 .chu21 {
                    font-size: 25px;
                    margin-top: 2%;
                    color: #584e4e;
                }
                .chu2 .chu22 {
                    font-size: 20px;
                    color: #6f6363;
                }
                .anh1 img {
                    width: 20%;
                    height: 410px;
                    position: absolute;
                    bottom: 120px;
                    margin-bottom: 1%;
                    left: 40%;
                }


                @media only screen and (min-width: 600px) and (max-width: 800px) {
                    .banner {
                        height: 500px;
                    }
                    .banner .lop1 {
                        height: 200px;
                        margin-top: 300px;
                    }
                    .banner .lop2 {
                        height: 130px;
                        margin-bottom: 70px;
                        width: 88%;
                        left: 6%;
                    }
                    .banner .lop3 {
                        height: 350px;
                        width: 86%;
                        left: 7%;
                        bottom: 70px;
                    }
                    .banner .lopt {
                        bottom: 200px;
                        left: 15%;
                    }
                    .lopt img {
                        height: 160px;
                    }
                    .banner .anh1 img {
                        height: 360px;
                        bottom: 70px;
                        width: 30%;
                        left: 35%;
                    }
                    .banner .chu2 {
                        height: 140px;
                        width: 60%;
                        bottom: 30px;
                        left: 20%;
                    }
                    .chu2 .chu21 {
                        margin-top: 1%;
                        font-size: 22px;
                    }
                    .chu2 .chu22 {
                        font-size: 17px;
                    }
                    .banner .chu1 {
                        font-size: 20px;
                        width: 22%;
                        bottom: 250px;
                        right: 13%;
                        /* Giữ nguyên !important để đảm bảo ghi đè thành công */
                        animation: troi1 2s ease !important;
                    }   
                    @keyframes troi1 {
                        0% { opacity: 0.5; right: 15%; }
                        100% { opacity: 1; right: 13%; }
                    }
                }

                
                @media only screen and (max-width: 599px) {
                    .banner {
                        height: 500px;
                    }
                    .banner .lop1 {
                        height: 200px;
                        margin-top: 300px;
                    }
                    .banner .lop2 {
                        height: 130px;
                        margin-bottom: 70px;
                        width: 88%;
                        left: 6%;
                    }
                    .banner .lop3 {
                        height: 350px;
                        width: 86%;
                        left: 7%;
                        bottom: 70px;
                    }
                    .banner .lopt {
                        bottom: 200px;
                        left: 15%;
                    }
                    .lopt img {
                        height: 140px;
                    }
                    .banner .anh1 img {
                        height: 360px;
                        width: 30%;
                        left: 35%;
                        bottom: 70px;
                    }
                    .banner .chu2 {
                        height: 140px;
                        width: 68%;
                        bottom: 30px;
                        left: 16%;
                    }
                    .chu2 .chu21 {
                        margin-top: 0%;
                        height: 30px;
                        font-size: 20px;
                    }
                    .chu2 .chu22 {
                        font-size: 15px;
                        width: 96%;
                    }
                    .banner .chu1 {
                        font-size: 16px;
                        width: 27%;
                        bottom: 250px;
                        right: 10%;
                        line-height: normal;
                        animation: troi4 2s ease-in-out;
                    }
                    /* Thêm keyframes troi4 nếu ông có dùng ở trên */
                    @keyframes troi4 {
                        0% { opacity: 0.5; right: 12%; }
                        100% { opacity: 1; right: 10%; }
                    }
                }
                
            `}</style>
        </>
    );
};

export default HomeCustomer;